// API Route pour le formulaire de contact
import { NextRequest, NextResponse } from 'next/server';
import { formConfig } from '@/lib/config';

// TODO: Implémenter l'envoi d'email via AWS SES
// Pour l'instant, cette route est un placeholder

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Validation
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      );
    }

    // TODO: Envoyer l'email via AWS SES
    // Exemple avec AWS SDK:
    // const ses = new AWS.SES();
    // await ses.sendEmail({
    //   Source: formConfig.contactEmail,
    //   Destination: { ToAddresses: [formConfig.contactEmail] },
    //   Message: { ... }
    // }).promise();

    // Pour l'instant, on retourne un succès
    // En production, implémenter l'envoi réel
    console.log('Nouvelle demande de devis:', { name, email, phone, message });

    return NextResponse.json(
      { 
        success: true,
        message: 'Votre demande a été envoyée avec succès. Nous vous contacterons rapidement.' 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur formulaire:', error);
    return NextResponse.json(
      { error: 'Une erreur est survenue. Veuillez réessayer.' },
      { status: 500 }
    );
  }
}


