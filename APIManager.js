class APIManager {
    constructor() {
        this.data = {
            user: {},
            friends: [],
            quote: "",
            pokemon: {},
            aboutMe: ""
        };
    }

    getApisConfig() {
        return [
            { url: 'https://randomuser.me/api/?results=7' },
            { url: 'https://api.kanye.rest' },
            { url: `https://pokeapi.co/api/v2/pokemon/${Math.floor(Math.random() * 1025) + 1}` },
            { url: 'https://baconipsum.com/api/?type=all-meat&paras=1' }
        ];
    }

    async fetchGeneric(url) {
        const response = await fetch(url);
        return response.json();
    }

    async fetchData() {
        try {
            const [
                usersResponse, 
                kanyeResponse, 
                pokemonResponse, 
                baconResponse
            ] = await Promise.all(
                this.getApisConfig().map(api => this.fetchGeneric(api.url))
            );

            this.processData(usersResponse, kanyeResponse, pokemonResponse, baconResponse);
        }
        catch (error) {
            console.error("Failed to fetch users:", error);
        }
    }

    processData(usersRes, kanyeRes, pokemonRes, baconRes) {
        const users = usersRes.results;

        this.data.mainUser = this._extractMainUser(users[0]);
        this.data.friends = this._extractFriends(users.slice(1));
        this.data.quote = kanyeRes.quote;
        this.data.pokemon = this._extractPokemon(pokemonRes);
        this.data.aboutMe = baconRes[0];

        console.log("Data updated: ", this.data);
    }

    _extractMainUser(user) {
        return {
            name: `${user.name.first} ${user.name.last}`,
            profilePic: user.picture.large,
            location: `${user.location.city}, ${user.location.state}`
        };
    }

    _extractFriends(friends) {
        return friends.map(friend => `${friend.name.first} ${friend.name.last}`);
    }

    _extractPokemon(pokemon) {
        const pokeName = pokemon.name;
        return {
            name: pokeName.charAt(0).toUpperCase() + pokeName.slice(1),
            image: pokemon.sprites.front_default
        };
    }
}