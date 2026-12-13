import { AxiosResponse } from 'axios';
import { StatusCodes } from 'http-status-codes';
import { Request, Response } from 'express';
import { gigService } from '@gateway/service/api/gig.service';

export class Delete {
  public async gig(req: Request, res: Response): Promise<void> {
    const response: AxiosResponse = await gigService.deleteGig(req.params.gigId as string, req.params.sellerId as string);
    res.status(StatusCodes.OK).json({ message: response.data.message });
  }
}
