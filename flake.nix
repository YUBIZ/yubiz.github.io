{
  description = "dev shell";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";

  outputs =
    { self, nixpkgs }:
    let
      supportedSystems = [ "x86_64-linux" ];
      forAllSystems = nixpkgs.lib.genAttrs supportedSystems;
    in
    {
      packages = forAllSystems (
        system:
        let
          pkgs = import nixpkgs { inherit system; };
          pnpm = pkgs.pnpm_12;
        in
        {
          default = pkgs.stdenvNoCC.mkDerivation (finalAttrs: {
            pname = "yubiz-log";
            version = "0";
            src = self;

            pnpmDeps = pkgs.fetchPnpmDeps {
              inherit (finalAttrs) pname version src;
              inherit pnpm;
              fetcherVersion = 5;
              hash = "sha256-I6PWODJDhoE9tUzmYYexlzIWxmBr0Bo7ERx4CUpr9Uk=";
            };

            nativeBuildInputs = [
              pkgs.nodejs_26
              pnpm
              pkgs.pnpmConfigHook
            ];

            env = {
              NEXT_TELEMETRY_DISABLED = "1";
              NEXT_BUILD_ID = builtins.substring 0 12 (builtins.baseNameOf self.outPath);
              # the commit time, for dates shown on the site (stdenv defaults it to 1980)
              SOURCE_DATE_EPOCH = toString self.lastModified;
            };

            buildPhase = ''
              runHook preBuild
              pnpm run build
              runHook postBuild
            '';

            installPhase = ''
              runHook preInstall
              cp -r out $out
              runHook postInstall
            '';
          });
        }
      );

      devShells = forAllSystems (
        system:
        let
          pkgs = import nixpkgs { inherit system; };
        in
        {
          default = pkgs.mkShell {
            packages = [
              pkgs.nodejs_26
              pkgs.pnpm_12
            ];

            NEXT_TELEMETRY_DISABLED = "1";

            # stdenv sets 1980 here; local builds show the current year instead
            shellHook = ''
              unset SOURCE_DATE_EPOCH
            '';
          };
        }
      );
    };
}
