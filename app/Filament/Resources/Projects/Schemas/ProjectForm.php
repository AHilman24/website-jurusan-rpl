<?php

namespace App\Filament\Resources\Projects\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TagsInput;
use Filament\Schemas\Schema;

class ProjectForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('title')
                    ->required(),
                Select::make('categorie_id')
                    ->label('Categorie')
                    ->relationship('categorie', 'id')
                    ->required(),
                Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                TagsInput::make('tech_stack')
                    ->placeholder('Tambahkan teknologi')
                    ->separator(',')
                    ->columnSpanFull(),
                TextInput::make('link_preview')
                    ->default(null),
                TextInput::make('github_link')
                    ->default(null),
                FileUpload::make('thumbnail')
                    ->image()
                    ->default(null),
                Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])
                    ->default('draft')
                    ->required(),
            ]);
    }
}
