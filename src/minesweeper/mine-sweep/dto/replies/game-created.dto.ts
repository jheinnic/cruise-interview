import {IsPositive, IsUUID, Max} from 'class-validator';
import {IGameCreatedDto} from '@jchptf/minesweeper-contract';
import {UUID} from '../../../utility/uuid.type.js';

export class GameCreatedDto implements IGameCreatedDto
{
   @IsUUID()
   public readonly gameBoardId: UUID;

   @IsPositive()
   @Max(2147483647)
   public readonly nextTurnId: number;

   constructor( gameBoardId: UUID, nextTurnId: number )
   {
      this.gameBoardId = gameBoardId;
      this.nextTurnId = nextTurnId;
   }
}
