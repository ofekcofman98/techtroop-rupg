class User {
    constructor(rawUserData) {
        this.url = 'https://randomuser.me/api/?results=7';
        
        this.name = `${rawUserData.name.first} ${rawUserData.name.last}`;
        this.profilePic = rawUserData.picture.large;
        this.location = `${rawUserData.location.city}, ${rawUserData.location.state}`;
    }
}

class Pokemon {
    constructor(rawPokemonData) {
        const pokeName = rawPokemonData.name;
        this.name = pokeName.charAt(0).toUpperCase() + pokeName.slice(1);
        this.image = rawPokemonData.sprites.front_default;
    }
}