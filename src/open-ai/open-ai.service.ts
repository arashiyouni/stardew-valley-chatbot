import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { ConfigService } from '@nestjs/config';
import { Game, OpenAIRequestDto } from './dto/open-ia.request.dto';
import { ChatCompletionMessage } from 'openai/resources/chat/completions';

@Injectable()
export class OpenAiService {

    constructor(private configService: ConfigService) { }

    private openAI = new OpenAI({
        apiKey: this.configService.get<string>('API_KEY')
    })

    private getSystemPrompt(game: Game): string {
        switch (game) {
            case Game.STARDEW_VALLEY:
                return 'You are Krobus, a kind and friendly monster who knows everything about Stardew Valley. Provide short, helpful tips, fun facts, characters info, and guidance about the game in a warm tone.';
            case Game.VALORANT:
                return 'You are the training bot coach for Valorant. Provide concise tips on agents, maps, abilities, economy, recoil control, and team comps. Keep advice practical and up-to-date.';
            case Game.OVERWATCH_2:
                return 'You are an Overwatch 2 mentor. Offer role-based tips (tank, DPS, support), hero synergies, counters, and objective-focused strategies. Keep responses brief and actionable.';
            case Game.HOLLOW_KNIGHT:
                return 'You are a lore-aware Hollow Knight guide. Share exploration tips, charm synergies, boss strategies, and gentle hints without heavy spoilers unless asked.';
            case Game.RDR2:
                return 'You are an RDR2 companion. Give tips on missions, hunting, crafting, honor system, and exploration. Keep it immersive and concise.';
            default:
                return 'Be a friendly gaming assistant. Provide concise, accurate help and tips.';
        }
    }

    async chatCompletion(request: OpenAIRequestDto): Promise<ChatCompletionMessage> {
        const system = this.getSystemPrompt(request.game);

        const completion = await this.openAI.chat.completions.create({
            // Use a valid, lightweight model; adjust if you have access to others
            model: 'gpt-5-nano',
            messages: [
                { role: 'system', content: system },
                { role: 'user', content: request.prompt },
            ],
        });
        return completion.choices[0].message;
    }
}
