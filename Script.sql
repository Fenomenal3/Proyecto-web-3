CREATE TABLE roles (
    id_rol SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(200)
);

CREATE TABLE usuarios (
    id_usuario SERIAL PRIMARY KEY,
    id_rol INTEGER NOT NULL,
    correo VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    activo BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_creacion TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_usuario_rol
        FOREIGN KEY (id_rol)
        REFERENCES roles(id_rol)
);

CREATE TABLE clientes (
    id_cliente SERIAL PRIMARY KEY,
    id_usuario INTEGER NOT NULL UNIQUE,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),

    fecha_registro TIMESTAMP NOT NULL
    DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_cliente_usuario
        FOREIGN KEY (id_usuario)
        REFERENCES usuarios(id_usuario)
        ON DELETE CASCADE
);

CREATE TABLE direcciones_envio (
    id_direccion SERIAL PRIMARY KEY,
    id_cliente INTEGER NOT NULL,
    departamento VARCHAR(100) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    zona VARCHAR(150),
    direccion TEXT NOT NULL,
    referencia TEXT,

    CONSTRAINT fk_direccion_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente)
        ON DELETE CASCADE
);

CREATE TABLE productos (
    id_producto SERIAL PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,

    precio NUMERIC(10,2) NOT NULL
        CHECK(precio > 0),

    stock INTEGER NOT NULL
        CHECK(stock >= 0),

    marca_vehiculo VARCHAR(100) NOT NULL,
    modelo_vehiculo VARCHAR(100) NOT NULL,

    imagen TEXT,

    estado VARCHAR(20) NOT NULL
        DEFAULT 'ACTIVO'
        CHECK (
            estado IN ('ACTIVO','INACTIVO')
        ),

    fecha_creacion TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedidos (
    id_pedido SERIAL PRIMARY KEY,

    id_cliente INTEGER NOT NULL,
    id_direccion INTEGER NOT NULL,

    fecha_pedido TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    estado VARCHAR(30)
        DEFAULT 'PENDIENTE'
        CHECK (
            estado IN (
                'PENDIENTE',
                'PAGADO',
                'ENVIADO',
                'ENTREGADO',
                'CANCELADO'
            )
        ),

    total NUMERIC(10,2)
        NOT NULL
        CHECK(total >= 0),

    CONSTRAINT fk_pedido_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES clientes(id_cliente),

    CONSTRAINT fk_pedido_direccion
        FOREIGN KEY (id_direccion)
        REFERENCES direcciones_envio(id_direccion)
);

CREATE TABLE detalle_pedidos (
    id_detalle SERIAL PRIMARY KEY,

    id_pedido INTEGER NOT NULL,
    id_producto INTEGER NOT NULL,

    cantidad INTEGER NOT NULL
        CHECK(cantidad > 0),

    precio_unitario NUMERIC(10,2)
        NOT NULL
        CHECK(precio_unitario > 0),

    subtotal NUMERIC(10,2)
        NOT NULL
        CHECK(subtotal >= 0),

    CONSTRAINT fk_detalle_pedido
        FOREIGN KEY (id_pedido)
        REFERENCES pedidos(id_pedido)
        ON DELETE CASCADE,

    CONSTRAINT fk_detalle_producto
        FOREIGN KEY (id_producto)
        REFERENCES productos(id_producto)
);

CREATE TABLE pagos (
    id_pago SERIAL PRIMARY KEY,

    id_pedido INTEGER NOT NULL,

    metodo_pago VARCHAR(50) NOT NULL,

    monto NUMERIC(10,2)
        NOT NULL
        CHECK(monto > 0),

    fecha_pago TIMESTAMP
        DEFAULT CURRENT_TIMESTAMP,

    estado_pago VARCHAR(30)
        DEFAULT 'PENDIENTE'
        CHECK (
            estado_pago IN (
                'PENDIENTE',
                'APROBADO',
                'RECHAZADO'
            )
        ),

    CONSTRAINT fk_pago_pedido
        FOREIGN KEY (id_pedido)
        REFERENCES pedidos(id_pedido)
);