import {IsUUID} from 'class-validator';
import {IResumeGameRequestDto} from '@jchptf/minesweeper-contract';
import {UUID} from '../../../utility/uuid.type.js';

export class ResumeGameRequestDto implements IResumeGameRequestDto {
   @IsUUID()
   public readonly gameBoardUuid: UUID;

   constructor(gameBoardUuid: UUID) {
      this.gameBoardUuid = gameBoardUuid;
   }
}