import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOW!';
  }

  public introduce(): string {
    return 'Me Rex!';
  }

  public modifyDetail(): string {
    return 'SUccesfully modified!';
  }
}
