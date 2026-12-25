import {UUID} from '../../utility/uuid.type.js';
import {
   ICreateGameRequestDto, IGameCreatedDto, IMakeMoveRequestDto, IPlayerTurnOutcomeDto
} from '@jchptf/minesweeper-contract';

export interface IGameBoardService {
   createGameBoard(boardId: UUID, createGameBoardDto: ICreateGameRequestDto): Promise<IGameCreatedDto>;

   makeMove(boardId: UUID, makeMoveRequestDto: IMakeMoveRequestDto): Promise<IPlayerTurnOutcomeDto>;
}