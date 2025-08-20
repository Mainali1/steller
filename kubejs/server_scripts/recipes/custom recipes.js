ServerEvents.recipes(event => {
     // Dark Matter
    event.shaped('projecte:dark_matter', [
        'AAA',
        'AUA',
        'AAA'
    ], {
        A: 'projecte:aeternalis_fuel',
        U: 'biggerreactors:uranium_block'
    });

    // Klein Star Ein
    event.shaped('projecte:klein_star_ein', [
        'MMM',
        'MAM',
        'MMM'
    ], {
        M: 'projecte:mobius_fuel',
        A: 'cataclysm:ancient_metal_ingot'
    });

    // Alchemical Chest
    event.shaped('projecte:alchemical_chest', [
        'LMH',
        'SIS',
        'ICI'
    ], {
        L: 'projecte:low_covalence_dust',
        M: 'projecte:medium_covalence_dust',
        H: 'projecte:high_covalence_dust',
        S: '#createbigcannons:stone',
        I: 'minecraft:iron_ingot',
        C: '#forge:chests/wooden'
    });

    // Transmutation Tablet
    event.shaped('projecte:transmutation_tablet', [
        'IDI',
        'DMD',
        'IDI'
    ], {
        I: 'cataclysm:ignitium_block',
        D: 'projecte:dark_matter_block',
        M: 'projecte:transmutation_table'
    });

    //Transmutation Interface
    event.shaped('projectexpansion:transmutation_interface', [
        'IJI',
        'JDJ',
        'IJI'
    ], {
        J: 'minecraft:hopper',
        I: 'projecte:red_matter_block',
        D: 'projecte:transmutation_table'
    });


    // Shapeless Recipes
    event.shapeless('salt:salt', [
        'meadow:alpine_salt'
    ]);

    event.shapeless('salt:salt', [
        'refurbished_furniture:sea_salt'
    ]);
    event.smelting( {tag: 'forge:ingots/iron'}, 'create:crushed_raw_iron');
    event.smelting( {tag: 'forge:ingots/gold'}, 'create:crushed_raw_gold');
    event.smelting( {tag: 'forge:ingots/copper'}, 'create:crushed_raw_copper');
    event.smelting( {tag: 'forge:ingots/zinc'}, 'create:crushed_raw_zinc');
    event.smelting( {tag: 'forge:ingots/silver'}, 'create:crushed_raw_silver');
    event.smelting( {tag: 'forge:ingots/tin'}, 'create:crushed_raw_tin');
    event.smelting( {tag: 'forge:ingots/lead'}, 'create:crushed_raw_lead');
    event.smelting( {tag: 'forge:ingots/uranium'}, 'create:crushed_raw_uranium');
    event.smelting( {tag: 'forge:ingots/nickel'}, 'create:crushed_raw_nickel');
});
