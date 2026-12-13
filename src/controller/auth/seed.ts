import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AxiosResponse } from 'axios';
import { authService } from '@gateway/service/api/auth.service';

export class AuthSeed {
  public async seed(req: Request, res: Response): Promise<void> {
    const count = req.params.count;
    if (typeof count !== 'string') {
      res.status(StatusCodes.BAD_REQUEST).json({ message: 'Invalid seed count' });
      return;
    }

    const response: AxiosResponse = await authService.seed(count);
    res.status(StatusCodes.OK).json({ message: response.data.message });
  }
}
