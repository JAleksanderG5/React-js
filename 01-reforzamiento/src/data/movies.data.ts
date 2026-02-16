export interface Movie{
    title: string;
    year: number;
    category: Category;
}

export enum Category{
    Comedy = 'Comedy',
    Horror = 'Horror',
    Action = 'Action'
}

export const movies: Movie[] = [
    {
        title: 'grew up',
        year: 2010,
        category: Category.Comedy,
    },
    {
        title: 'fast and furious',
        year: 2000,
        category: Category.Action,        
    },
    {
        title: 'scary movie',
        year: 2005,
        category: Category.Comedy,        
    },
    {
        title: 'scream',
        year: 2005,
        category: Category.Horror,        
    }
]