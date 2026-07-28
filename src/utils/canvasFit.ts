/**
 * Fit da resolução do projeto na área de preview do Editor.
 * O canvas Fabric mantém o espaço de coordenadas do PROJETO (ex.: 1080×1920) e
 * é exibido em dimensões reduzidas via setZoom — export e preview compartilham
 * as mesmas coordenadas.
 */

export const FIT_MAX_W = 1280;
export const FIT_MAX_H = 720;

export interface CanvasFit {
  /** Dimensões de exibição (px de tela). */
  width: number;
  height: number;
  /** Fator display/projeto (≤ 1 — nunca amplia). */
  zoom: number;
}

export function fitToBox(
  projectW: number,
  projectH: number,
  maxW = FIT_MAX_W,
  maxH = FIT_MAX_H
): CanvasFit {
  const zoom = Math.min(maxW / projectW, maxH / projectH, 1);
  return {
    width: Math.round(projectW * zoom),
    height: Math.round(projectH * zoom),
    zoom,
  };
}
