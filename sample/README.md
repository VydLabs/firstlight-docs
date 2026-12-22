# Scale
Convert a mark to another scale. Run the examples from the repository root.
Each command is followed by its expected output.

## Internal assessment
```sh
node sample/scale.mjs --score 35 --outOf 60 --target 40
```
Expected: 23.33

## End semester
```sh
node sample/scale.mjs --score 42 --total 50 --target 40
```
Expected: 33.60

## Half credit
```sh
node sample/scale.mjs --score 25 --outOf 50
```
Expected: 25.00

## Check with the instructor
```sh
node sample/scale.mjs --score 61 --outOf 60
```
Expected: 40.67
