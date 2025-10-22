<?php

namespace App\Filament\Resources\Achievements\Schemas;

use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class AchievementForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('rangking')
                    ->options(['gold' => 'Gold', 'silver' => 'Silver', 'bronze' => 'Bronze'])
                    ->required(),
                TextInput::make('name')
                    ->label('Student Name')
                    ->required(),
                Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                TextInput::make('category')
                    ->label('Jenis Lomba')
                    ->required(),
                Select::make('level')
                    ->options([
                        'kabupaten' => 'Kabupaten',
                        'provinsi' => 'Provinsi',
                        'nasional' => 'Nasional',
                        'internasional' => 'Internasional'
                    ])
                    ->required(),
                DatePicker::make('date')
                    ->required(),
                FileUpload::make('image')
                    ->image(),
            ]);
    }
}
