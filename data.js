// Test Data - All 10 Tests with correct answers
// Teil 1: 6 questions, Teil 2: 6 questions, Teil 3: 7 questions, Teil 4: 7 questions, Teil 5: 4 questions
// Total: 30 points (passing = 18 points = 60%)

const testData = [
    {
        testNumber: 1,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "R" },
                    { id: 2, question: "Frage 2", answer: "F" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "F" },
                    { id: 5, question: "Frage 5", answer: "R" },
                    { id: 6, question: "Frage 6", answer: "R" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "B" },
                    { id: 8, question: "Frage 8", answer: "A" },
                    { id: 9, question: "Frage 9", answer: "C" },
                    { id: 10, question: "Frage 10", answer: "B" },
                    { id: 11, question: "Frage 11", answer: "C" },
                    { id: 12, question: "Frage 12", answer: "A" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "H" },
                    { id: 14, question: "Frage 14", answer: "B" },
                    { id: 15, question: "Frage 15", answer: "I" },
                    { id: 16, question: "Frage 16", answer: "G" },
                    { id: 17, question: "Frage 17", answer: "C" },
                    { id: 18, question: "Frage 18", answer: "O" },
                    { id: 19, question: "Frage 19", answer: "F" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "J" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "N" },
                    { id: 24, question: "Frage 24", answer: "N" },
                    { id: 25, question: "Frage 25", answer: "N" },
                    { id: 26, question: "Frage 26", answer: "J" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "B" },
                    { id: 28, question: "Frage 28", answer: "B" },
                    { id: 29, question: "Frage 29", answer: "B" },
                    { id: 30, question: "Frage 30", answer: "C" }
                ]
            }
        ]
    },
    {
        testNumber: 2,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "R" },
                    { id: 2, question: "Frage 2", answer: "R" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "F" },
                    { id: 5, question: "Frage 5", answer: "R" },
                    { id: 6, question: "Frage 6", answer: "F" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "B" },
                    { id: 8, question: "Frage 8", answer: "B" },
                    { id: 9, question: "Frage 9", answer: "A" },
                    { id: 10, question: "Frage 10", answer: "B" },
                    { id: 11, question: "Frage 11", answer: "C" },
                    { id: 12, question: "Frage 12", answer: "A" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "I" },
                    { id: 14, question: "Frage 14", answer: "F" },
                    { id: 15, question: "Frage 15", answer: "J" },
                    { id: 16, question: "Frage 16", answer: "B" },
                    { id: 17, question: "Frage 17", answer: "0" },
                    { id: 18, question: "Frage 18", answer: "D" },
                    { id: 19, question: "Frage 19", answer: "H" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "J" },
                    { id: 21, question: "Frage 21", answer: "N" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "J" },
                    { id: 24, question: "Frage 24", answer: "N" },
                    { id: 25, question: "Frage 25", answer: "N" },
                    { id: 26, question: "Frage 26", answer: "J" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "B" },
                    { id: 28, question: "Frage 28", answer: "A" },
                    { id: 29, question: "Frage 29", answer: "B" },
                    { id: 30, question: "Frage 30", answer: "C" }
                ]
            }
        ]
    },
    {
        testNumber: 3,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "F" },
                    { id: 2, question: "Frage 2", answer: "R" },
                    { id: 3, question: "Frage 3", answer: "R" },
                    { id: 4, question: "Frage 4", answer: "F" },
                    { id: 5, question: "Frage 5", answer: "F" },
                    { id: 6, question: "Frage 6", answer: "R" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "C" },
                    { id: 8, question: "Frage 8", answer: "C" },
                    { id: 9, question: "Frage 9", answer: "B" },
                    { id: 10, question: "Frage 10", answer: "A" },
                    { id: 11, question: "Frage 11", answer: "A" },
                    { id: 12, question: "Frage 12", answer: "C" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "F" },
                    { id: 14, question: "Frage 14", answer: "J" },
                    { id: 15, question: "Frage 15", answer: "G" },
                    { id: 16, question: "Frage 16", answer: "I" },
                    { id: 17, question: "Frage 17", answer: "B" },
                    { id: 18, question: "Frage 18", answer: "0" },
                    { id: 19, question: "Frage 19", answer: "D" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "N" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "J" },
                    { id: 23, question: "Frage 23", answer: "N" },
                    { id: 24, question: "Frage 24", answer: "J" },
                    { id: 25, question: "Frage 25", answer: "J" },
                    { id: 26, question: "Frage 26", answer: "N" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "A" },
                    { id: 28, question: "Frage 28", answer: "B" },
                    { id: 29, question: "Frage 29", answer: "A" },
                    { id: 30, question: "Frage 30", answer: "C" }
                ]
            }
        ]
    },
    {
        testNumber: 4,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "F" },
                    { id: 2, question: "Frage 2", answer: "R" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "F" },
                    { id: 5, question: "Frage 5", answer: "R" },
                    { id: 6, question: "Frage 6", answer: "F" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "B" },
                    { id: 8, question: "Frage 8", answer: "B" },
                    { id: 9, question: "Frage 9", answer: "C" },
                    { id: 10, question: "Frage 10", answer: "B" },
                    { id: 11, question: "Frage 11", answer: "A" },
                    { id: 12, question: "Frage 12", answer: "C" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "F" },
                    { id: 14, question: "Frage 14", answer: "J" },
                    { id: 15, question: "Frage 15", answer: "I" },
                    { id: 16, question: "Frage 16", answer: "B" },
                    { id: 17, question: "Frage 17", answer: "0" },
                    { id: 18, question: "Frage 18", answer: "E" },
                    { id: 19, question: "Frage 19", answer: "C" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "N" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "N" },
                    { id: 24, question: "Frage 24", answer: "J" },
                    { id: 25, question: "Frage 25", answer: "J" },
                    { id: 26, question: "Frage 26", answer: "N" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "C" },
                    { id: 28, question: "Frage 28", answer: "B" },
                    { id: 29, question: "Frage 29", answer: "A" },
                    { id: 30, question: "Frage 30", answer: "B" }
                ]
            }
        ]
    },
    {
        testNumber: 5,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "R" },
                    { id: 2, question: "Frage 2", answer: "R" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "R" },
                    { id: 5, question: "Frage 5", answer: "F" },
                    { id: 6, question: "Frage 6", answer: "F" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "B" },
                    { id: 8, question: "Frage 8", answer: "A" },
                    { id: 9, question: "Frage 9", answer: "B" },
                    { id: 10, question: "Frage 10", answer: "C" },
                    { id: 11, question: "Frage 11", answer: "C" },
                    { id: 12, question: "Frage 12", answer: "A" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "J" },
                    { id: 14, question: "Frage 14", answer: "I" },
                    { id: 15, question: "Frage 15", answer: "G" },
                    { id: 16, question: "Frage 16", answer: "E" },
                    { id: 17, question: "Frage 17", answer: "0" },
                    { id: 18, question: "Frage 18", answer: "H" },
                    { id: 19, question: "Frage 19", answer: "B" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "N" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "N" },
                    { id: 24, question: "Frage 24", answer: "N" },
                    { id: 25, question: "Frage 25", answer: "J" },
                    { id: 26, question: "Frage 26", answer: "J" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "B" },
                    { id: 28, question: "Frage 28", answer: "A" },
                    { id: 29, question: "Frage 29", answer: "C" },
                    { id: 30, question: "Frage 30", answer: "B" }
                ]
            }
        ]
    },
    {
        testNumber: 6,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "F" },
                    { id: 2, question: "Frage 2", answer: "F" },
                    { id: 3, question: "Frage 3", answer: "R" },
                    { id: 4, question: "Frage 4", answer: "F" },
                    { id: 5, question: "Frage 5", answer: "R" },
                    { id: 6, question: "Frage 6", answer: "R" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "A" },
                    { id: 8, question: "Frage 8", answer: "A" },
                    { id: 9, question: "Frage 9", answer: "B" },
                    { id: 10, question: "Frage 10", answer: "C" },
                    { id: 11, question: "Frage 11", answer: "B" },
                    { id: 12, question: "Frage 12", answer: "A" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "J" },
                    { id: 14, question: "Frage 14", answer: "E" },
                    { id: 15, question: "Frage 15", answer: "H" },
                    { id: 16, question: "Frage 16", answer: "G" },
                    { id: 17, question: "Frage 17", answer: "F" },
                    { id: 18, question: "Frage 18", answer: "0" },
                    { id: 19, question: "Frage 19", answer: "D" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "J" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "J" },
                    { id: 24, question: "Frage 24", answer: "N" },
                    { id: 25, question: "Frage 25", answer: "J" },
                    { id: 26, question: "Frage 26", answer: "N" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "B" },
                    { id: 28, question: "Frage 28", answer: "B" },
                    { id: 29, question: "Frage 29", answer: "C" },
                    { id: 30, question: "Frage 30", answer: "C" }
                ]
            }
        ]
    },
    {
        testNumber: 7,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "R" },
                    { id: 2, question: "Frage 2", answer: "F" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "R" },
                    { id: 5, question: "Frage 5", answer: "F" },
                    { id: 6, question: "Frage 6", answer: "R" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "A" },
                    { id: 8, question: "Frage 8", answer: "A" },
                    { id: 9, question: "Frage 9", answer: "C" },
                    { id: 10, question: "Frage 10", answer: "B" },
                    { id: 11, question: "Frage 11", answer: "C" },
                    { id: 12, question: "Frage 12", answer: "B" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "F" },
                    { id: 14, question: "Frage 14", answer: "I" },
                    { id: 15, question: "Frage 15", answer: "J" },
                    { id: 16, question: "Frage 16", answer: "0" },
                    { id: 17, question: "Frage 17", answer: "G" },
                    { id: 18, question: "Frage 18", answer: "B" },
                    { id: 19, question: "Frage 19", answer: "H" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "N" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "J" },
                    { id: 23, question: "Frage 23", answer: "N" },
                    { id: 24, question: "Frage 24", answer: "N" },
                    { id: 25, question: "Frage 25", answer: "N" },
                    { id: 26, question: "Frage 26", answer: "J" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "C" },
                    { id: 28, question: "Frage 28", answer: "B" },
                    { id: 29, question: "Frage 29", answer: "B" },
                    { id: 30, question: "Frage 30", answer: "A" }
                ]
            }
        ]
    },
    {
        testNumber: 8,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "R" },
                    { id: 2, question: "Frage 2", answer: "F" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "R" },
                    { id: 5, question: "Frage 5", answer: "R" },
                    { id: 6, question: "Frage 6", answer: "R" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "C" },
                    { id: 8, question: "Frage 8", answer: "B" },
                    { id: 9, question: "Frage 9", answer: "C" },
                    { id: 10, question: "Frage 10", answer: "B" },
                    { id: 11, question: "Frage 11", answer: "C" },
                    { id: 12, question: "Frage 12", answer: "A" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "F" },
                    { id: 14, question: "Frage 14", answer: "0" },
                    { id: 15, question: "Frage 15", answer: "I" },
                    { id: 16, question: "Frage 16", answer: "E" },
                    { id: 17, question: "Frage 17", answer: "D" },
                    { id: 18, question: "Frage 18", answer: "B" },
                    { id: 19, question: "Frage 19", answer: "C" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "J" },
                    { id: 21, question: "Frage 21", answer: "M" },
                    { id: 22, question: "Frage 22", answer: "J" },
                    { id: 23, question: "Frage 23", answer: "M" },
                    { id: 24, question: "Frage 24", answer: "M" },
                    { id: 25, question: "Frage 25", answer: "J" },
                    { id: 26, question: "Frage 26", answer: "J" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "C" },
                    { id: 28, question: "Frage 28", answer: "C" },
                    { id: 29, question: "Frage 29", answer: "B" },
                    { id: 30, question: "Frage 30", answer: "B" }
                ]
            }
        ]
    },
    {
        testNumber: 9,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "F" },
                    { id: 2, question: "Frage 2", answer: "R" },
                    { id: 3, question: "Frage 3", answer: "F" },
                    { id: 4, question: "Frage 4", answer: "R" },
                    { id: 5, question: "Frage 5", answer: "R" },
                    { id: 6, question: "Frage 6", answer: "F" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "C" },
                    { id: 8, question: "Frage 8", answer: "A" },
                    { id: 9, question: "Frage 9", answer: "B" },
                    { id: 10, question: "Frage 10", answer: "B" },
                    { id: 11, question: "Frage 11", answer: "A" },
                    { id: 12, question: "Frage 12", answer: "C" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "F" },
                    { id: 14, question: "Frage 14", answer: "J" },
                    { id: 15, question: "Frage 15", answer: "E" },
                    { id: 16, question: "Frage 16", answer: "H" },
                    { id: 17, question: "Frage 17", answer: "G" },
                    { id: 18, question: "Frage 18", answer: "I" },
                    { id: 19, question: "Frage 19", answer: "0" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "J" },
                    { id: 21, question: "Frage 21", answer: "N" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "J" },
                    { id: 24, question: "Frage 24", answer: "N" },
                    { id: 25, question: "Frage 25", answer: "N" },
                    { id: 26, question: "Frage 26", answer: "J" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "B" },
                    { id: 28, question: "Frage 28", answer: "C" },
                    { id: 29, question: "Frage 29", answer: "A" },
                    { id: 30, question: "Frage 30", answer: "B" }
                ]
            }
        ]
    },
    {
        testNumber: 10,
        teile: [
            {
                teil: 1,
                title: "Teil 1 - Richtig oder Falsch",
                questions: [
                    { id: 1, question: "Frage 1", answer: "R" },
                    { id: 2, question: "Frage 2", answer: "F" },
                    { id: 3, question: "Frage 3", answer: "R" },
                    { id: 4, question: "Frage 4", answer: "R" },
                    { id: 5, question: "Frage 5", answer: "F" },
                    { id: 6, question: "Frage 6", answer: "R" }
                ]
            },
            {
                teil: 2,
                title: "Teil 2 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 7, question: "Frage 7", answer: "A" },
                    { id: 8, question: "Frage 8", answer: "C" },
                    { id: 9, question: "Frage 9", answer: "A" },
                    { id: 10, question: "Frage 10", answer: "C" },
                    { id: 11, question: "Frage 11", answer: "B" },
                    { id: 12, question: "Frage 12", answer: "B" }
                ]
            },
            {
                teil: 3,
                title: "Teil 3 - Anzeigen (Zuordnung)",
                questions: [
                    { id: 13, question: "Frage 13", answer: "E" },
                    { id: 14, question: "Frage 14", answer: "F" },
                    { id: 15, question: "Frage 15", answer: "0" },
                    { id: 16, question: "Frage 16", answer: "J" },
                    { id: 17, question: "Frage 17", answer: "C" },
                    { id: 18, question: "Frage 18", answer: "G" },
                    { id: 19, question: "Frage 19", answer: "I" }
                ]
            },
            {
                teil: 4,
                title: "Teil 4 - Ja oder Nein",
                questions: [
                    { id: 20, question: "Frage 20", answer: "J" },
                    { id: 21, question: "Frage 21", answer: "J" },
                    { id: 22, question: "Frage 22", answer: "N" },
                    { id: 23, question: "Frage 23", answer: "N" },
                    { id: 24, question: "Frage 24", answer: "J" },
                    { id: 25, question: "Frage 25", answer: "J" },
                    { id: 26, question: "Frage 26", answer: "N" }
                ]
            },
            {
                teil: 5,
                title: "Teil 5 - Mehrfachauswahl (A, B, C)",
                questions: [
                    { id: 27, question: "Frage 27", answer: "C" },
                    { id: 28, question: "Frage 28", answer: "B" },
                    { id: 29, question: "Frage 29", answer: "C" },
                    { id: 30, question: "Frage 30", answer: "A" }
                ]
            }
        ]
    }
];
