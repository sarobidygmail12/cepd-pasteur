import { Request, Response } from "express";
import { functionSenderNewLetter } from "@Utils";
import { NewLetter } from "@Models";
import { Types } from "mongoose";

export default class NewLetterController {
  static addNewLetter = async (req: Request, res: Response) => {
    const { lastName, email } = req.body;
    try {
      const verify = await NewLetter.findOne({
        email,
      });

      if (verify || !email) {
        throw verify;
      }

      const saved = await NewLetter.create({
        lastName,
        email,
      });
      res.status(200).send(saved);
    } catch (err: any) {
      console.log("err", err);
      res.status(500).send(err);
    }
  };

  static RemoveNewLetter = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const saved = await NewLetter.deleteOne({ _id: Types.ObjectId(id) });
      res.status(200).send(
        `<html lang="fr">
          <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Confirmation de désabonnement</title>
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333333; max-width: 600px; margin: 0 auto; padding: 20px;text-align: center;diplay:flex;align-items: center;justify-content: center;">
                          <div>
                            <h1 style="color: #444444; font-size: 24px; margin-bottom: 20px;">Confirmation de désabonnement</h1>
                            <p style="font-size: 16px;">Vous ne recevrez plus de newLetter de pasteur rosy.</p>
                            <p style="font-size: 14px; color: #666666; margin-top: 30px;">Si vous avez des questions, n'hésitez pas à nous contacter.</p>
                          </div>
          </body>
</html>`
      );
    } catch (err: any) {
      res.status(500).send(err);
    }
  };

  static sendNewLetter = async (req: Request, res: Response) => {
    const { content, title } = req.body;

    try {
      functionSenderNewLetter(title, content);

      res.status(200).send({ success: true });
    } catch (err: any) {
      console.log("test");
      res.status(500).send(err);
    }
  };

  static count = async (req: Request, res: Response) => {
    try {
      const list = await NewLetter.find();
      res.status(200).send({ success: true, count: list.length });
    } catch (err: any) {
      res.status(500).send(err);
    }
  };
}
