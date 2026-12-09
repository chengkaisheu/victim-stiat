
define([
    'pipAPI',
    'https://cdn.jsdelivr.net/gh/baranan/minno-tasks@0.*/stiat/qualtrics/qstiat6.js'
], function(APIConstructor, stiatExtension) {

    var API = new APIConstructor();

    return stiatExtension({

        category: {
            name: 'Jordan',
            title: {
                media: {word: 'Jordan'},
                css: {
                    color: '#31b404',
                    'font-size': '2em'
                },
                height: 7
            },
            media: [
                {image: window.jordanImageURL}
            ],
            css: {
                color: '#31b404',
                'font-size': '3em',
                'width': '200px',
                'height': 'auto',
                'max-height': '250px',
                'object-fit': 'contain'
            }
        },

        attribute1: {
            name: 'Unpleasant',
            title: {
                media: {word: 'Negative'},
                css: {
                    color: '#31b404',
                    'font-size': '2em'
                },
                height: 7
            },
            media: [
                {word: 'Bomb'},
                {word: 'Abuse'},
                {word: 'Sadness'},
                {word: 'Pain'},
                {word: 'Poison'},
                {word: 'Grief'}
            ],
            css: {
                color: '#31b404',
                'font-size': '3em'
            }
        },

        attribute2: {
            name: 'Pleasant',
            title: {
                media: {word: 'Positive'},
                css: {
                    color: '#31b404',
                    'font-size': '2em'
                },
                height: 7
            },
            media: [
                {word: 'Paradise'},
                {word: 'Pleasure'},
                {word: 'Cheer'},
                {word: 'Wonderful'},
                {word: 'Splendid'},
                {word: 'Love'}
            ],
            css: {
                color: '#31b404',
                'font-size': '3em'
            }
        },

        base_url: {
            image: ''
        }

    });
});
