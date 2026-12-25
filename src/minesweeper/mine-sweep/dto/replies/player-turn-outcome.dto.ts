import { IsDefined, IsPositive, Max, Min, IsUUID } from "class-validator";
import { RevealedCellContent } from "./revealed-cell-content.class.js";
import {
   IPlayerTurnOutcomeDto,
   PlayerStatus,
} from "@jchptf/minesweeper-contract";
import { UUID } from "src/minesweeper/utility/uuid.type.js";

export class PlayerTurnOutcomeDto implements IPlayerTurnOutcomeDto {
   @IsUUID()
   public readonly gameBoardId: UUID;

   @IsPositive()
   @Max(2147483647)
   readonly afterTurnId: number;

   @IsPositive()
   @Max(2147483647)
   readonly nextTurnId: number;

   @IsDefined()
   readonly playerStatus: PlayerStatus;

   @IsDefined()
   readonly cellsRevealed: ReadonlyArray<RevealedCellContent>;

   @Min(0)
   readonly safeCellsLeft: number;

   constructor(
      gameBoardId: UUID,
      afterTurnId: number,
      nextTurnId: number,
      playerStatus: PlayerStatus,
      cellsRevealed: ReadonlyArray<RevealedCellContent>,
      safeCellsLeft: number,
   ) {
      this.gameBoardId = gameBoardId;
      this.afterTurnId = afterTurnId;
      this.nextTurnId = nextTurnId;
      this.playerStatus = playerStatus;
      this.cellsRevealed = cellsRevealed;
      this.safeCellsLeft = safeCellsLeft;
   }
}
