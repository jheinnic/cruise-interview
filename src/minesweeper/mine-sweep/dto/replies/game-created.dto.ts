import {IsPositive, IsUUID, Max, Min} from 'class-validator';
import {IGameCreatedDto} from '@jchptf/minesweeper-contract';
import {UUID} from '../../../utility/uuid.type.js';

export class GameCreatedDto implements IGameCreatedDto
{
   @IsUUID()
   public readonly gameBoardId: UUID;

   @IsPositive()
   @Max(2147483647)
   public readonly firstTurnId: number;

   @Min(3)
   public readonly xSize: number;

   @Min(3)
   public readonly ySize: number;

   @Min(1)
   public readonly safeCellsLeft: number;

   constructor( gameBoardId: UUID, firstTurnId: number, xSize: number, ySize: number, safeCellsLeft: number )
   {
      this.gameBoardId = gameBoardId;
      this.firstTurnId = firstTurnId;
      this.xSize = xSize;
      this.ySize = ySize;
      this.safeCellsLeft = safeCellsLeft;
   }
}
