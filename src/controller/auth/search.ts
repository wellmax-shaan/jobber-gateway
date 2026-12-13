import { authService } from '@gateway/service/api/auth.service';
import { AxiosResponse } from 'axios';
import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export class Search {
  public async gigById(req: Request<{ gigId: string }>, res: Response): Promise<void> {
    const response: AxiosResponse = await authService.getGig(req.params.gigId);
    res.status(StatusCodes.OK).json({ message: response.data.message, gig: response.data.gig });
  }

  public async gigs(req: Request<{ from: string; size: string; type: string }>, res: Response): Promise<void> {
  const { from, size, type } = req.params;
  let query = '';
  const objList = Object.entries(req.query);
  const lastItemIndex = objList.length - 1;

  console.log(req.query)

  objList.forEach(([key, value], index) => {
    query += `${key}=${value}${index !== lastItemIndex ? '&' : ''}`;
  });

  const response: AxiosResponse = await authService.getGigs(`${query}`, from, size, type);
  res.status(StatusCodes.OK).json({
    message: response.data.message,
    total: response.data.total,
    gigs: response.data.gigs
  });

  
}
}