#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")/.."
mkdir -p public/fotografias
fetch() {
  local name="$1" url="$2" tmp
  tmp=$(mktemp)
  if curl --fail --location --retry 2 --max-time 90 --user-agent 'YuyoDev photo integration/1.0 (contacto@yuyodev.com.ar)' "$url" -o "$tmp" && [[ $(file -b --mime-type "$tmp") == image/jpeg ]]; then
    chmod 644 "$tmp"
    mv "$tmp" "public/fotografias/$name.jpg"
  else
    rm -f "$tmp"
    echo "No se pudo obtener $name como JPEG. No se reemplazó el archivo." >&2
    return 1
  fi
}
fetch pedernal 'https://upload.wikimedia.org/wikipedia/commons/1/13/Vi%C3%B1edos_en_el_Valle_de_Pedernal%2C_San_Juan%2C_Argentina.JPG'
fetch arquitectura 'https://images.unsplash.com/photo-1754864208187-549bc6a074b9?fit=max&w=1600&q=85&fm=jpg'
fetch resistencia 'https://images.pexels.com/photos/33932029/pexels-photo-33932029.jpeg?w=1600&auto=compress&cs=tinysrgb'
fetch jardineria 'https://images.pexels.com/photos/7854134/pexels-photo-7854134.jpeg?w=1200&auto=compress&cs=tinysrgb'
echo 'Cuatro fotografías guardadas en public/fotografias.'
