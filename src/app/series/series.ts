export class Series {
    private id: number;
    private name: string;
    private channel: string;
    private seasons: number;
    private description: string;
    private webpage: string;
    private poster: string;

    constructor(id: number, name: string, channel: string, seasons: number, description: string, webpage: string, poster: string) {
        this.id = id;
        this.name = name;
        this.channel = channel;
        this.seasons = seasons;
        this.description = description;
        this.webpage = webpage;
        this.poster = poster;
    }
    
}