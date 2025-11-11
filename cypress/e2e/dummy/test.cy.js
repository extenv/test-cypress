describe("my website", () => {
    beforeEach(() => {
        cy.visit("https://extenv.github.io/JISEKAI-DUNGEON/");
    });

    it("menampilkan judul halaman dengan benar", () => {
        cy.visit("https://extenv.github.io/JISEKAI-DUNGEON/")
    });

    it('klik hiragana', function () {
        cy.visit('https://extenv.github.io/JISEKAI-DUNGEON/')
        cy.get('button.bg-red-700').should('have.attr', '@click', 'startLearning(\'hiragana\')').click();
    });
});
