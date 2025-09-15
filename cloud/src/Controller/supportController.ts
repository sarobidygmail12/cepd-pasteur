import { Request, Response } from "express";
import { NewLetter } from "@Models";
import { sendMail } from "@Utils";

export default class supportController {
  static SendMail = async (req: Request, res: Response) => {
    const { content, title } = req.body;
    try {
      await sendMail({
        to: process.env.mail_support,
        subject: `[PROBLEME CEPD] ${title}`,
        body: `
        <div>
          Bonjour Tahiana,<br /><br />
          <p>${content}</p>
        </div>`,
        title: "BUG.",
      });

      res.status(200).send({ successs: true });
    } catch (err: any) {
      res.status(500).send(err);
    }
  };

  static contactUs = async (req: Request, res: Response) => {
    const { nom, email,message } = req.body;
    try {

      await sendMail({
        to: process.env.mail_contactUs,
        subject: `Prise de contact`,
        body: `
        <div>
          <p>${message}</p>
          <br/>
          <b>${nom}</b>
        </div>`,
        title: "Prise de contact",
      });

      await sendMail({
        to: email,
        subject: `Merci pour votre message`,
        body: `
        <div>
         <p>Bonjour ${nom},</p>
          <br/>
          Merci pour votre message. l'équipe de Rosy Mihigo a bien reçu votre message et nous reviendrons vers vous dans les plus brefs délais.
        </div>`,
        title: "Merci pour votre message 😊",
      });

      NewLetter.create({
        lastName: nom,
        email: email,
      });

      res.status(200).send({ successs: true });
    } catch (err: any) {
      res.status(500).send(err);
    }
  };
}
