CREATE TABLE triagem (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    id_aluno INTEGER NOT NULL,
    id_paciente INTEGER NOT NULL,
    descricao TEXT,
    realizado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    tipo_dor VARCHAR(50) NOT NULL,
    evolucao VARCHAR(50),
    fonte_dor VARCHAR(50) NOT NULL,
    local VARCHAR(50) NOT NULL,
    intensidade VARCHAR(30) NOT NULL,
    frequencia VARCHAR(30) NOT NULL,
    duracao VARCHAR(50),
    FOREIGN KEY(id_aluno) REFERENCES aluno(id),
    FOREIGN KEY(id_paciente) REFERENCES paciente(id)
);

CREATE TABLE triagem_padrao (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    id_triagem INTEGER NOT NULL,
    padrao VARCHAR(100) NOT NULL,
    FOREIGN KEY(id_triagem) REFERENCES triagem(id)
);

CREATE TABLE aluno (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    matricula VARCHAR(50) NOT NULL UNIQUE,
    nome VARCHAR(100) NOT NULL,
    senha VARCHAR(50) NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE professor (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    matricula VARCHAR(50) NOT NULL UNIQUE,
    nome VARCHAR(100) NOT NULL,
    senha VARCHAR(50) NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE TABLE banca (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    id_professor INTEGER NOT NULL UNIQUE,
    id_triagem INTEGER NOT NULL UNIQUE,
    nota DECIMAL(4,2) NOT NULL,
    avaliado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    FOREIGN KEY (id_professor) REFERENCES professor(id),
    FOREIGN KEY (id_triagem) REFERENCES triagem(id)
);

CREATE TABLE paciente (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    data_nascimento DATE NOT NULL,
    nome VARCHAR(100) NOT NULL,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    sexo VARCHAR(10) NOT NULL CHECK (sexo IN ('masculino', 'feminino')),
    telefone VARCHAR(11),
    cor VARCHAR(15),
    estado_civil VARCHAR(30),
    escolaridade VARCHAR(50),
    ocupacao VARCHAR(50),
    queixa TEXT NOT NULL,
    dificuldades VARCHAR(100),
    habitos VARCHAR(100),
    sintoma VARCHAR(100) NOT NULL
);

CREATE TABLE exame_esclerotomo (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    id_triagem INTEGER NOT NULL,
    id_esclerotomo INTEGER NOT NULL,
    registrado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    regiao VARCHAR(100) NOT NULL,
    dor_referida VARCHAR(100) NOT NULL,
    observacao TEXT,
    FOREIGN KEY(id_triagem) REFERENCES triagem(id),
    FOREIGN KEY(id_esclerotomo) REFERENCES esclerotomos(id)
);

CREATE TABLE esclerotomos (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    segmento VARCHAR(50) NOT NULL,
    estrutura_ossea_fascia TEXT NOT NULL
);

CREATE TABLE exame_motilidade (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    id_triagem INTEGER NOT NULL,
    id_miotomo INTEGER NOT NULL,
    registrado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    escala VARCHAR(50) NOT NULL,
    regiao VARCHAR(100) NOT NULL,
    observacao TEXT,
    FOREIGN KEY(id_triagem) REFERENCES triagem(id),
    FOREIGN KEY(id_miotomo) REFERENCES miotomos(id)
);

CREATE TABLE miotomos (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    segmento VARCHAR(50) NOT NULL,
    acao TEXT NOT NULL
);

CREATE TABLE exame_sensibilidade (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    id_triagem INTEGER NOT NULL UNIQUE,
    id_dermatomo INTEGER NOT NULL UNIQUE,
    registrado_em DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    alteracao TEXT NOT NULL,
    regiao VARCHAR(100) NOT NULL,
    observacao TEXT,
    FOREIGN KEY(id_triagem) REFERENCES triagem(id),
    FOREIGN KEY(id_dermatomo) REFERENCES dermatomos(id)
);

CREATE TABLE dermatomos (
    id INTEGER PRIMARY KEY AUTO_INCREMENT NOT NULL,
    segmento VARCHAR(50) NOT NULL,
    area_cutanea TEXT NOT NULL
);