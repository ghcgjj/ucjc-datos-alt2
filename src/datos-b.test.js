import 'fake-indexeddb/auto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import mod, { datos, normalizarMoneda, campanaDeFecha, campanaDe } from './ucjc-datos.js';

describe('ucjc-pedidos (Datos B)', () => {
  it('exporta metadatos y API datos', () => {
    expect(mod).toEqual({ nombre: 'datos', version: '0.8.0' });
    expect(typeof datos.guardarPedido).toBe('function');
    expect(customElements.get('ucjc-pedidos')).toBeTruthy();
    expect(customElements.get('ucjc-datos')).toBeFalsy();
  });

  it('moneda: EUR, USD y GBP; si falta o no se reconoce, EUR', () => {
    expect(normalizarMoneda('usd')).toBe('USD');
    expect(normalizarMoneda('GBP')).toBe('GBP');
    expect(normalizarMoneda(undefined)).toBe('EUR');
    expect(normalizarMoneda('XXX')).toBe('EUR');
  });

  it('campaña según la fecha del pedido', () => {
    expect(campanaDeFecha('2026-11-27')).toEqual({ codigo: 'black-friday-2026', etiqueta: 'Black Friday' });
    expect(campanaDeFecha('2026-11-30').etiqueta).toBe('Black Friday');
    expect(campanaDeFecha('2026-11-26').etiqueta).toBe('Normal');
    expect(campanaDeFecha('2025-11-28').etiqueta).toBe('Black Friday');
    expect(campanaDeFecha('2026-02-14').etiqueta).toBe('San Valentín');
    expect(campanaDeFecha('2026-12-20').etiqueta).toBe('Navidad');
    expect(campanaDeFecha('2027-01-03').etiqueta).toBe('Navidad');
    expect(campanaDeFecha('2027-01-15').etiqueta).toBe('Rebajas de enero');
    expect(campanaDeFecha('2026-09-10').etiqueta).toBe('Vuelta al campus');
    expect(campanaDeFecha('2026-10-12')).toEqual({ codigo: 'normal', etiqueta: 'Normal' });
    expect(campanaDeFecha(undefined).etiqueta).toBe('Normal');
  });

  it('la campaña guardada en el pedido manda sobre la fecha', () => {
    expect(campanaDe({ fecha: '2026-10-12', campana: { codigo: 'black-friday-2026', etiqueta: 'Black Friday' } }).etiqueta).toBe('Black Friday');
    expect(campanaDe({ fecha: '2026-02-10' }).etiqueta).toBe('San Valentín');
  });
});

describe('presentacion-campus@1 y buscador', () => {
  const fuente = readFileSync('src/ucjc-datos.js', 'utf8');
  it('ningún color a mano fuera de un valor de reserva, sin forzar y sin fuente propia', () => {
    fuente.split('\n').forEach((l) => (l.match(/#[0-9a-fA-F]{3,8}\b/g) || []).forEach(() => expect(l).toMatch(/--ucjc-[a-z-]+,\s*#/)));
    expect(fuente).not.toMatch(/rgba?\(/);
    expect(fuente.includes('!' + 'important')).toBe(false);
    expect(fuente).not.toMatch(/system-ui/);
  });
  it('el buscador filtra por texto (sin tildes), estado y campaña', () => {
    const el = document.createElement('ucjc-pedidos');
    const usuarios = [{ id: 'u1', nombre: 'Ana Ruiz' }, { id: 'u2', nombre: 'Luis Pérez' }];
    const pedidos = [
      { id: 'PED-1', userId: 'u1', prenda: 'Taza de graduación', estado: 'entregado', fecha: '2026-02-14' },
      { id: 'PED-2', userId: 'u2', prenda: 'Sudadera', estado: 'pagado', fecha: '2026-11-27' },
    ];
    el._q = 'graduacion'; expect(el.filtrarPedidos(pedidos, usuarios).map((p) => p.id)).toEqual(['PED-1']);
    el._q = 'luis perez'; expect(el.filtrarPedidos(pedidos, usuarios).map((p) => p.id)).toEqual(['PED-2']);
    el._q = ''; el._estado = 'pagado'; expect(el.filtrarPedidos(pedidos, usuarios).map((p) => p.id)).toEqual(['PED-2']);
    el._estado = 'todos'; el._camp = 'san-valentin'; expect(el.filtrarPedidos(pedidos, usuarios).map((p) => p.id)).toEqual(['PED-1']);
  });
});

describe('pedido-confirmado @1 + @2 y detalle', () => {
  it('un mismo pedido por @1 y @2 se guarda una vez, con la moneda y la campaña del @2', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 50));
    const base = { pedidoId: 'PED-T1', usuarioId: 'u1', creadoEn: '2026-11-28T10:00:00Z', total: 19.98, lineas: [{ productoId: 'prod-102', nombre: 'Sudadera con capucha', precio: 19.98, cantidad: 1 }] };
    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@1', { detail: base }));
    await new Promise((r) => setTimeout(r, 50));
    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@2', { detail: { ...base, moneda: 'USD', 'campaña': 'black-friday-2026' } }));
    await new Promise((r) => setTimeout(r, 80));
    const todos = (await datos.todos('pedidos')).filter((p) => p.id === 'PED-T1');
    expect(todos.length).toBe(1);
    expect(todos[0].moneda).toBe('USD');
    expect(todos[0].campana.codigo).toBe('black-friday-2026');
    expect(todos[0].lineas.length).toBe(1);
  });

  it('@1 y @2 a la vez (mismo instante) no se pisan: gana la moneda y campaña del @2', async () => {
    const el = document.createElement('ucjc-pedidos');
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 50));
    const base = { pedidoId: 'PED-T2', usuarioId: 'u1', creadoEn: '2026-11-29T10:00:00Z', total: 30, lineas: [{ productoId: 'prod-102', nombre: 'Sudadera', precio: 30, cantidad: 1 }] };
    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@2', { detail: { ...base, moneda: 'GBP', 'campaña': 'black-friday-2026' } }));
    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@1', { detail: base }));
    await new Promise((r) => setTimeout(r, 150));
    const todos = (await datos.todos('pedidos')).filter((p) => p.id === 'PED-T2');
    expect(todos.length).toBe(1);
    expect(todos[0].moneda).toBe('GBP');
    expect(todos[0].campana.codigo).toBe('black-friday-2026');
  });

  it('el pedido nuevo sale arriba y se ve en todas las copias de la pieza sin recargar', async () => {
    const a = document.createElement('ucjc-pedidos');
    const b = document.createElement('ucjc-pedidos');
    b.setAttribute('modo', 'pedido');
    document.body.append(a, b);
    await new Promise((r) => setTimeout(r, 80));
    window.dispatchEvent(new CustomEvent('ucjc:identidad:sesion-cambiada@1', { detail: { autenticado: true, usuario: { id: 'u-nuevo', email: 'n@ucjc.edu', nombre: 'Nuevo' }, momento: new Date().toISOString() } }));
    await new Promise((r) => setTimeout(r, 80));
    window.dispatchEvent(new CustomEvent('ucjc:compra:pedido-confirmado@1', { detail: { pedidoId: 'PED-NUEVO', usuarioId: 'u-nuevo', creadoEn: new Date().toISOString(), total: 12, lineas: [{ productoId: 'prod-109', nombre: 'Gorra bordada', precio: 12, cantidad: 1 }] } }));
    await new Promise((r) => setTimeout(r, 200));
    const primera = a.shadowRoot.querySelector('[data-filas] tr .id');
    expect(primera?.textContent).toContain('PED-NUEVO');
    expect(b.shadowRoot.textContent).toContain('PED-NUEVO');
  });
});
