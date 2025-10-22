<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $guarded = [];
    protected $casts = [
        'tech_stack' => 'array',
    ];

    public function categorie(){
        return $this->belongsTo(Categorie::class,'categorie_id');
    }
}
