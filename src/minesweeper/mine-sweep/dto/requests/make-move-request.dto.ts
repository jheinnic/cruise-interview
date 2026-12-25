import {IsPositive, Max, Min} from 'class-validator';
import {IMakeMoveRequestDto} from '@jchptf/minesweeper-contract';

export class MakeMoveRequestDto implements IMakeMoveRequestDto {
   @IsPositive()
   @Max(2147483647)
   public readonly turnId: number = 0;

   @Min(0)
   public readonly xCell: number = 0;

   @Min(0)
   public readonly yCell: number = 0;
}