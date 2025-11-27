DROP DATABASE IF EXISTS CineEstelar;
CREATE DATABASE CineEstelar;
USE CineEstelar;


CREATE TABLE filme (
        id_filme INT AUTO_INCREMENT PRIMARY KEY,
        titulo varchar(100),
        genero varchar(100),
        duracao INT,
        classificação varchar(10),
        sinopse text,
        em_cartaz boolean DEFAULT true
);

CREATE TABLE sala (
    id_sala INT AUTO_INCREMENT PRIMARY KEY,
    nome_sala varchar(50),
    capacidade int,
    tipo_sala varchar(50)
);

CREATE TABLE sessao (
    id_sessao INT AUTO_INCREMENT PRIMARY KEY,
    data_sessão date,
    hora_sessão time,
    preco_ingresso DECIMAL(10,2),
    id_filme INT,
    id_sala INT,
    FOREIGN KEY (id_filme) REFERENCES filme(id_filme),
    FOREIGN KEY (id_sala) REFERENCES sala(id_sala)
);

CREATE TABLE ingresso (
    id_ingresso INT AUTO_INCREMENT PRIMARY KEY,
    id_sessao INT,
    data_venda datetime,
    valor_pago DECIMAL(10,2),
    forma_pagamento VARCHAR(20),
    assento VARCHAR(10),
    FOREIGN KEY (id_sessao) REFERENCES sessao(id_sessao)
);

INSERT INTO filme (titulo, genero, duracao, classificação, sinopse, em_cartaz)values
('CLASH ROYALE', 'Ação', 2, '12', 'dois reis se enfrentam em uma arena', true),
('HOMEM ARANHA', 'Ação', 110, '10', 'super heroi q tem o poder de uma ranha', true);

INSERT INTO sala (nome_sala, capacidade, tipo_sala)values
('Sala A', 120, '2D'),
('Sala B', 120, '3D');

INSERT INTO sessao (data_sessão, hora_sessão, preco_ingresso, id_filme, id_sala)values
('2025-11-10', '19:00:00', 25.00, 1, 1),
('2025-11-10', '21:00:00', 30.00, 2, 2);

INSERT INTO ingresso (id_sessao, data_venda, valor_pago, forma_pagamento, assento)values
(1, '2025-11-09 14:20:00', 25.00, 'Credito', 'A10'),
(2, '2025-11-09 15:00:00', 30.00, 'Debito', 'A11');

SELECT * FROM sessao;

SELECT id_sessao, COUNT(*) AS total_ingressos
FROM ingresso
GROUP BY id_sessao;

SELECT filme.titulo,
COUNT(ingresso.id_ingresso) AS quantidade
FROM ingresso
INNER JOIN sessao ON sessao.id_sessao = ingresso.id_sessao
INNER JOIN filme ON sessao.id_filme = filme.id_filme
GROUP BY filme.titulo 
ORDER BY quantidade DESC;

SELECT sala.nome_sala, filme.titulo FROM sessao
INNER JOIN sala ON sessao.id_sala = sala.id_sala
INNER JOIN filme ON sessao.id_filme = filme.id_filme

SELECT SUM(valor_pago) AS total_vendas
FROM ingresso
WHERE DATE(data_venda) = '2025-11-09';

