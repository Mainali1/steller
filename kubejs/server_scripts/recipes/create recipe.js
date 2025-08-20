//Philosopher's Stone
ServerEvents.recipes(event => {
    event.recipes.create.mechanical_crafting('projecte:philosophers_stone', [
        'ABCBA',
        'BDEDB',
        'CEFEC',
        'BDEDB',
        'ABCBA'
    ], {
        A: 'minecraft:netherite_ingot',
        B: 'minecraft:obsidian',
        C: 'quark:blaze_lantern',
        D: 'cataclysm:cursium_ingot',
        E: 'cataclysm:ignitium_ingot',
        F: 'cataclysm:witherite_ingot'
    });
    //Transmutation Tablet
    event.recipes.create.mechanical_crafting('projecte:transmutation_table', [
        'AAAAA',
        'ABCBA',
        'ACDCA',
        'ABCBA',
        'AAAAA'
    ], {
        A: 'minecraft:obsidian',
        B: 'quark:blaze_lantern',
        C: 'minecraft:netherite_block',
        D: 'projecte:philosophers_stone'
    });
});