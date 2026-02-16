import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, acceptPrivacy } = body;

    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { message: "Preencha todos os campos obrigatórios." },
        { status: 400 }
      );
    }

    if (!acceptPrivacy) {
      return NextResponse.json(
        { message: "É necessário aceitar a política de privacidade." },
        { status: 400 }
      );
    }

    // TODO: Integrar com Resend, SendGrid ou Nodemailer
    // Por enquanto, apenas valida e retorna sucesso
    // Exemplo com Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'site@dominio.com',
    //   to: process.env.CONTACT_EMAIL,
    //   subject: `Contato: ${subject}`,
    //   html: `<p>Nome: ${name}</p><p>Email: ${email}</p><p>Telefone: ${phone}</p><p>Assunto: ${subject}</p><p>Mensagem: ${message}</p>`,
    // });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { message: "Erro ao processar mensagem." },
      { status: 500 }
    );
  }
}
