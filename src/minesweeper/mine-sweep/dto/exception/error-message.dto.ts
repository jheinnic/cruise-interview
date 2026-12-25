import {ErrorCode, IErrorEvent} from '@jchptf/minesweeper-contract';
import {IsDefined, IsNotEmpty, IsNotIn} from 'class-validator';

export class ErrorEvent implements IErrorEvent {
   @IsDefined()
   @IsNotIn([ErrorCode.OK])
   public readonly errorCode: ErrorCode = ErrorCode.OK;

   @IsNotEmpty()
   message: string = '';
}
