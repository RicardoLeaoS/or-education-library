import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { leadSubmissionSchema } from "@validators";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const webhookUrl = process.env.LEAD_WEBHOOK_URL;

const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export async function POST(request: NextRequest) {
  const json = await request.json().catch(() => null);
  if (!json) {
    return NextResponse.json({ error: "Payload inválido" }, { status: 400 });
  }

  const parsed = leadSubmissionSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Dados inválidos",
        details: parsed.error.issues.map((issue) => issue.message)
      },
      { status: 400 }
    );
  }

  const payload = {
    ...parsed.data,
    submitted_at: new Date().toISOString()
  };

  if (!supabase) {
    console.warn("Supabase não configurado. Lead armazenado apenas em memória.", payload);
  } else {
    const { error } = await supabase.from("leads").insert({
      full_name: payload.fullName,
      email: payload.email,
      organization: payload.organization,
      interest: payload.interest,
      notes: payload.notes,
      consent: payload.consent,
      source: payload.source,
      submitted_at: payload.submitted_at
    });

    if (error) {
      console.error("Erro ao salvar lead", error);
      return NextResponse.json({ error: "Não foi possível registrar o lead" }, { status: 500 });
    }
  }

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "lead.created", payload })
      });
    } catch (error) {
      console.warn("Falha ao notificar webhook de lead", error);
    }
  }

  return NextResponse.json(
    {
      leadId: crypto.randomUUID(),
      createdAt: payload.submitted_at,
      message: "Obrigado! Entraremos em contato em até 2 dias úteis."
    },
    { status: 201 }
  );
}
