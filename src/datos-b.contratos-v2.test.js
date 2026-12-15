/**
 * Contratos @2 (v0.2.17, firmados el 14/12, en Pages el 16/12):
 * Datos manda lista-pedidos-cambiada@2 (causa + revision) y escucha carrito-cambiado@2 (moneda).
 */
import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { EVT, datos } from './ucjc-datos.js';

const LISTA2 = 'ucjc:datos:lista-pedidos-cambiada@2';
const CARRITO2 = 'ucjc:compra:carrito-cambiado@2';
const espera = (ms = 150) => new Promise((r) => setTimeout(r, ms));
const mandar = (nombre, detail) => window.dispatchEvent(new CustomEvent(nombre, { detail }));
const ahora = () => new Date().toISOString();
const entrar = (id) => mandar(EVT.sesion, { autenticado: true, usuario: { id, email: `${id}@ucjc.edu`, nombre: id }, momento: ahora() });
const salir = () => mandar(EVT.sesion, { autenticado: false, usuario: null, momento: ahora() });
const pedido = (id, usuarioId) => ({ pedidoId: id, usuarioId, creadoEn: ahora(), total: 43.98, lineas: [{ productoId: 'prod-101', nombre: 'Camiseta', precio: 21.99, cantidad: 2 }] });
const linea = (precio, cantidad) => ({ productoId: 'prod-101', nombre: 'Camiseta', precio, cantidad });

let el; let v1; let v2; let orden;
const o1 = (e) => { v1.push(e.detail); orden.push(1); };
const o2 = (e) => { v2.push(e.detail); orden.push(2); };
const limpiar = () => { v1 = []; v2 = []; orden = []; };
const montar = async () => { el = document.createElement('ucjc-pedidos'); document.body.appendChild(el); await espera(); };

beforeEach(async () => {
  sessionStorage.clear();
  limpiar();
  window.addEventListener(EVT.lista, o1);
  window.addEventListener(LISTA2, o2);
  await montar();
});
afterEach(() => { window.removeEventListener(EVT.lista, o1); window.removeEventListener(LISTA2, o2); el.remove(); });
const carrito = () => el.shadowRoot.querySelector('[data-aviso="carrito"]');

describe('lista-pedidos-cambiada@2 (lo manda Datos)', () => {
  it('lleva exactamente los seis campos, con causa «carga» al cargar, y acompaña siempre al @1', () => {
    expect(v2.length).toBeGreaterThan(0);
    expect(Object.keys(v2[0]).sort()).toEqual(['causa', 'momento', 'revision', 'totalPedidos', 'ultimoPedidoId', 'usuarioId']);
    expect(v2[0]).toMatchObject({ causa: 'carga', usuarioId: null, totalPedidos: 0, ultimoPedidoId: null });
    expect(Number.isInteger(v2[0].revision) && v2[0].revision >= 1).toBe(true);
    expect(v1.length).toBe(v2.length);
    expect(orden.slice(0, 2)).toEqual([1, 2]);
    expect(Object.keys(v1[0]).sort()).toEqual(['momento', 'totalPedidos', 'ultimoPedidoId', 'usuarioId']);
  });

  it('al entrar manda «login» con los pedidos y al salir «logout» con la lista vacía', async () => {
    limpiar();
    entrar('u1'); await espera();
    expect(v2).toHaveLength(1);
    expect(v2[0]).toMatchObject({ causa: 'login', usuarioId: 'u1', totalPedidos: 3, ultimoPedidoId: 'PED-127' });
    limpiar();
    salir(); await espera();
    expect(v2).toHaveLength(1);
    expect(v2[0]).toMatchObject({ causa: 'logout', usuarioId: null, totalPedidos: 0, ultimoPedidoId: null });
  });

  it('con la sesión ya abierta al montarse la causa es «carga», no «login»', async () => {
    entrar('u1'); await espera();
    el.remove(); limpiar();
    await montar();
    expect(v2.at(-1)).toMatchObject({ causa: 'carga', usuarioId: 'u1' });
  });

  it('que Identidad repita el mismo estado no es otro «login» ni otro «logout»', async () => {
    entrar('u1'); await espera(); limpiar();
    entrar('u1'); await espera();
    expect(v2.map((d) => d.causa)).toEqual(['carga']);
    salir(); await espera(); limpiar();
    salir(); await espera();
    expect(v2.map((d) => d.causa)).toEqual(['carga']);
  });

  it('un pedido que llega por @1 y @2 se anuncia una sola vez, con causa «pedido»', async () => {
    entrar('u-ped'); await espera(); limpiar();
    mandar(EVT.pedido2, { ...pedido('PED-V2-1', 'u-ped'), moneda: 'USD' });
    mandar(EVT.pedido1, pedido('PED-V2-1', 'u-ped'));
    await espera(300);
    expect(v2).toHaveLength(1);
    expect(v2[0]).toMatchObject({ causa: 'pedido', usuarioId: 'u-ped', totalPedidos: 1, ultimoPedidoId: 'PED-V2-1' });
  });

  it('tras salir y volver a entrar los pedidos siguen en el almacén', async () => {
    entrar('u-vuelve'); await espera();
    mandar(EVT.pedido2, { ...pedido('PED-V2-2', 'u-vuelve'), moneda: 'EUR' }); await espera(250);
    salir(); await espera(); limpiar();
    entrar('u-vuelve'); await espera();
    expect(v2.at(-1)).toMatchObject({ causa: 'login', totalPedidos: 1, ultimoPedidoId: 'PED-V2-2' });
  });

  it('la revision crece siempre por usuario y la de null es una serie aparte, también tras volver a montar la pieza', async () => {
    const vistas = {};
    const revisar = (e) => { const k = String(e.detail.usuarioId); (vistas[k] ||= []).push(e.detail.revision); };
    window.addEventListener(LISTA2, revisar);
    entrar('u-rev'); await espera();
    salir(); await espera();
    entrar('u-rev'); await espera();
    el.remove(); await montar();
    window.removeEventListener(LISTA2, revisar);
    expect(vistas['u-rev'][0]).toBe(1);
    expect(vistas['u-rev'].length).toBeGreaterThanOrEqual(3);
    Object.values(vistas).forEach((r) => r.forEach((n, i) => { if (i) expect(n).toBeGreaterThan(r[i - 1]); }));
  });

  it('entrar y salir muy seguido no deja un «login» atrasado detrás del «logout»', async () => {
    limpiar();
    entrar('u1'); salir();
    await espera(300);
    expect(v2.at(-1)).toMatchObject({ causa: 'logout', usuarioId: null });
    expect(v2.filter((d) => d.causa === 'login').every((d) => d.usuarioId === 'u1')).toBe(true);
  });
});

describe('carrito-cambiado@2 (lo escucha Datos)', () => {
  it('enseña las unidades y el total en la moneda del carrito, y lo quita al vaciarse', async () => {
    mandar(CARRITO2, { lineas: [linea(21.99, 2)], totalLineas: 2, moneda: 'USD', momento: ahora() }); await espera();
    expect(carrito().textContent).toContain('2 unidades');
    expect(carrito().textContent).toMatch(/43,98\s*(US\$|USD)/);
    mandar(CARRITO2, { lineas: [], totalLineas: 0, moneda: 'USD', momento: ahora() }); await espera();
    expect(carrito()).toBeFalsy();
  });

  it('cuando Compra manda @1 y @2, manda el @2 en cualquier orden', async () => {
    mandar(CARRITO2, { lineas: [linea(21.99, 3)], totalLineas: 3, moneda: 'USD', momento: ahora() });
    mandar(EVT.carrito, { lineas: [linea(19.99, 3)], totalLineas: 3, momento: ahora() }); await espera();
    expect(carrito().textContent).toMatch(/65,97\s*(US\$|USD)/);
  });

  it('con una Compra que solo manda @1 sigue funcionando, y un @2 sin moneda válida se ignora', async () => {
    mandar(CARRITO2, { lineas: [linea(1, 9)], totalLineas: 9, moneda: 'XXX', momento: ahora() }); await espera();
    expect(carrito()).toBeFalsy();
    mandar(EVT.carrito, { lineas: [linea(19.99, 2)], totalLineas: 2, momento: ahora() }); await espera();
    expect(carrito().textContent).toContain('2 unidades');
  });
});

it('los pedidos de prueba quedan guardados una vez', async () => {
  expect((await datos.todos('pedidos')).filter((p) => p.id === 'PED-V2-1')).toHaveLength(1);
});
