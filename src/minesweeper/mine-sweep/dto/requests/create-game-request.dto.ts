import {Min} from 'class-validator';
import {ICreateGameRequestDto} from '@jchptf/minesweeper-contract';
import {MaxByProduct} from '../../../utility/validation/max-by-product.constraint.js';

export class CreateGameRequestDto implements ICreateGameRequestDto {
   @Min(3)
   public readonly xSize: number = 0;

   @Min(3)
   public readonly ySize: number = 0;

   @Min(1)
   @MaxByProduct(['xSize', 'ySize'])
   public readonly mineCount: number = 0;
}