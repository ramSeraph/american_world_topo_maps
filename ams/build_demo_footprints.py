"""Build the two Pages footprint overlays from the published STAC and tiling assignments."""

import argparse
import json
from collections import Counter
from pathlib import Path

import pyarrow.parquet as pq
from shapely import from_wkb, to_geojson


def build(index, assignments, output):
    policy = json.loads(assignments.read_text())
    layers = policy["layers"]
    series_layer = {}
    for layer, spec in layers.items():
        for series in spec["per_series"]:
            if series in series_layer:
                raise ValueError(f"Series {series} occurs in both layers")
            series_layer[series] = layer

    excluded = set(policy["excluded"])
    features = {layer: [] for layer in layers}
    counts = {layer: Counter() for layer in layers}
    columns = ["id", "geometry", "scale_denominator", "iomaps:source_properties"]
    for row in pq.read_table(index, columns=columns).to_pylist():
        sheet = row["id"]
        if f"{sheet}.tif" in excluded:
            excluded.remove(f"{sheet}.tif")
            continue
        props = row["iomaps:source_properties"]
        series = props["series"]
        layer = series_layer[series]
        counts[layer][series] += 1
        features[layer].append({
            "type": "Feature",
            "properties": {
                "sheet": sheet,
                "title": props["fragment_title"] or props["sheet_title"],
                "scale": row["scale_denominator"],
            },
            "geometry": json.loads(to_geojson(from_wkb(row["geometry"]))),
        })

    if excluded or any(counts[layer] != spec["per_series"] for layer, spec in layers.items()):
        raise ValueError("The STAC inventory differs from the mosaic assignments")
    output.mkdir(parents=True, exist_ok=True)
    for layer, rows in features.items():
        path = output / f"AMS-{layer}-bounds.geojson"
        data = {"type": "FeatureCollection", "features": rows}
        path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
        print(f"{path.name}  {len(rows):,} footprints")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("index", type=Path, help="Published AMS STAC GeoParquet")
    parser.add_argument("assignments", type=Path, help="assignments.json from the mosaic build")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    build(args.index, args.assignments, args.output)
