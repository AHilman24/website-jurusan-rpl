<?php

namespace App\Filament\Resources\Partnerships\Schemas;

use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\FileUpload;
use Filament\Schemas\Schema;

class PartnershipForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                FileUpload::make('logo')
                    ->image(),
                TextInput::make('website')
                    ->url()
                    ->default(null),
            ]);
    }
}
