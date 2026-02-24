const info = {
    header: {
        title: "Eggify"
    },
    content: {
        leftColumn: {
            top: {
                title: "Elevate Your Culinary Experience with Eggify",
                desc: "Explore recipes, plan your week, and shop seamlessly. Elevate your dining experience effortlessly. From curated recipes to nutrition insights, we've cracked the code for a tasteful journey in every bite."
            },
            middle: {
                date: "Mon Feb 23 2026 11:01:35 GMT+0700 (Western Indonesia Time)",
                meals: [
                    "Bread & Jam, Coffee",
                    "Grilled Chicken, Salad",
                    "Fruit tarts, Chocolate mousse"
                ],
                totalTime: 30,
                totalCalories: 1000,
                recipes: [
                    {
                        title: "Red Bread & Jam",
                        time: 4,
                        calories: 250
                    },
                    {
                        title: "Grilled Chicken",
                        time: 4,
                        calories: 250
                    },
                    {
                        title: "Cashew Nut Salad",
                        time: 4,
                        calories: 250
                    },
                ]
            },
            bottom: {
                tasks: [
                    {
                        name: "Avocado toast",
                        calories: 250,
                        ingredients: [
                            "Avocado",
                            "Bread",
                            "Eggs"
                        ],
                        time: 15,
                        state: "In progress"
                    },
                    {
                        name: "Alfredo Pasta",
                        calories: 400,
                        ingredients: [
                            "Alfredo",
                            "Chicken",
                            "Pasta"
                        ],
                        time: 20,
                        state: "To do"
                    },
                    {
                        name: "Quinoa Salad",
                        calories: 200,
                        ingredients: [
                            "Carrot",
                            "Tomato",
                            "Mints"
                        ],
                        time: 10,
                        state: "Cancelled"
                    },
                    {
                        name: "Grilled Chicken",
                        calories: 250,
                        ingredients: [
                            "Chicken",
                            "Spices",
                            "Oil"
                        ],
                        time: 30,
                        state: "To do"
                    },
                ],
                notes: [
                    '1. Try the new Mango Tango Smoothie recipe for a refreshing breakfast tomorrow!',
                    '2. Incorporate at least one plant-based meal into dinner routine for a balanced diet.',
                    '3. Saute spinach with garlic for a entire burst of flavor in my favorite dish.'
                ]
            }
        },
        rightColumn: {
            top: {
                shoppingList: [
                    {
                        name: "Eggs",
                        img: "https://placehold.net/default.svg",
                        desc: "2 dozens"
                    },
                    {
                        name: "Chicken breast",
                        img: "https://placehold.net/default.svg",
                        desc: "1.5kg"
                    },
                    {
                        name: "Cheese",
                        img: "https://placehold.net/default.svg",
                        desc: "300gr"
                    },
                    {
                        name: "Milk",
                        img: "https://placehold.net/default.svg",
                        desc: "5ltr"
                    },
                    {
                        name: "Chocolate",
                        img: "https://placehold.net/default.svg",
                        desc: "2pc"
                    },
                    {
                        name: "Bread",
                        img: "https://placehold.net/default.svg",
                        desc: "4pc"
                    },
                    {
                        name: "Potatoes",
                        img: "https://placehold.net/default.svg",
                        desc: "3kg"
                    }
                ]
            },
            bottom: {
                title: "Offers for you",
                desc: "Personalized deals for you! Discover exclusive discounts and culinary delights.",
            }
        }
    }
}

export default info;