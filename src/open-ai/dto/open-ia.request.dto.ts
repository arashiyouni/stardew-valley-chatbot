import { IsEnum, IsString } from "class-validator";

export enum Game {
    STARDEW_VALLEY = 'stardew_valley',
    VALORANT = 'valorant',
    OVERWATCH_2 = 'overwatch_2',
    HOLLOW_KNIGHT = 'hollow_knight',
    RDR2 = 'rdr2',
}

export class OpenAIRequestDto {
    @IsString()
    prompt!: string;

    @IsEnum(Game)
    game!: Game;
}