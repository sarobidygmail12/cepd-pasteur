import { Request, Response } from "express";
import { Album, IAlbum } from "@Models";
import { Mongoose, Types } from "mongoose";

export default class AlbumController {

  static createAlbum = async (req: Request, res: Response) => {
    const { name } = req.body;

    
    try {

      const verify = await Album.find({ name });

      const count = await Album.count();
      if (verify.length) {
        res.status(500).send({ err: true, message: "album already existe." });
      }

      const albumSaved = await Album.create({ name });

      albumSaved.id=count+1;
      
      res.status(200).send(albumSaved);

    } catch (err: any) {
      res.status(500).send(err);
    }
  };

  static getAlbum = async (req: Request, res: Response) => {
    const { favorite } = req.query;
    let logic: any = {};
    if (favorite) {
      logic.favorite = favorite;
    }

    try {
      const albumsWithPictureCount = await Album.aggregate([
        {
          $lookup: {
            from: 'pictures', // this should match the name of the Picture collection
            localField: '_id',
            foreignField: 'album',
            as: 'pictures'
          }
        },
        {
          $project: {
            name: 1,
            favorite: 1,
            pictureCount: { $size: "$pictures" }
          }
        }
      ]);

      res.status(200).send(albumsWithPictureCount
        .filter((x)=>favorite ? x.favorite === true :true)
        .map((x:any,index:number)=>({...x,id:index+1})));

    } catch (err: any) {
      res.status(500).send(err);
    }
  };

  static deleteAlbum = async (req: Request, res: Response) => {
    const { listID } = req.body;
    try {
      const albumDeleted = await Album.deleteMany(listID);
      res.status(200).send("these album is deleted");
    } catch (err: any) {
      res.status(500).send(err);
    }
  };

  static deleteOneAlbum = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const albumDeleted = await Album.deleteOne({ _id: Types.ObjectId(id) });
      res.status(200).send("these album is deleted");
    } catch (err: any) {
      res.status(500).send(err);
    }
  };

  static favoriteAlbum = async (req: Request, res: Response) => {
    const { album } = req.body;
    try {
      await Album.updateMany(
        {},
        {
          $set: { favorite: false },
        }
      );

      const array = await [...album].map(async (x: any) => {
        let update;
        try {
          update = await Album.updateOne(
            {
              _id: Types.ObjectId(x._id),
            },
            {
              $set: { favorite: true },
            }
          );
        } catch (err: any) {
          console.error(err);
        }
        return update;
      });

      const result = await Promise.all(array);

      res.status(200).send(result);
    } catch (err: any) {
      res.status(500).send(err);
    }
  };
}
