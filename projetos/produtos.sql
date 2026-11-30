-- Exemplo adaptado da atividade de modelagem de banco de dados do CEUNSP.
-- Execute em um banco SQLite vazio. Os produtos e os preços são fictícios.
CREATE TABLE produto (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL,
    preco_centavos INTEGER NOT NULL CHECK (preco_centavos >= 0)
);

INSERT INTO produto (nome, preco_centavos) VALUES
    ('Teclado mecânico', 34990),
    ('Monitor de 24 polegadas', 89900),
    ('Cabo HDMI', 3990),
    ('Mouse sem fio', 12000);

-- Ordene pelos centavos e só depois formate o preço para exibição.
SELECT nome,
       printf('R$ %d,%02d', preco_centavos / 100, preco_centavos % 100) AS preco
FROM produto
ORDER BY preco_centavos DESC, id ASC
LIMIT 2;
