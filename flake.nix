{
  description = "Ellie portfolio development environment";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
  };

  outputs =
    { nixpkgs, ... }:
    let
      systems = [
        "aarch64-darwin"
        "aarch64-linux"
        "x86_64-darwin"
        "x86_64-linux"
      ];

      forAllSystems =
        callback:
        nixpkgs.lib.genAttrs systems (
          system:
          callback (
            import nixpkgs {
              inherit system;
            }
          )
        );
    in
    {
      devShells = forAllSystems (pkgs: let
        pnpmWithProjectCi = pkgs.writeShellApplication {
          name = "pnpm";
          runtimeInputs = [ pkgs.pnpm ];
          text = ''
            if [ "''${1:-}" = "ci" ]; then
              shift
              exec ${pkgs.pnpm}/bin/pnpm run ci "$@"
            fi

            exec ${pkgs.pnpm}/bin/pnpm "$@"
          '';
        };
      in {
        default = pkgs.mkShell {
          packages = [
            pkgs.nodejs_22
            pnpmWithProjectCi
            pkgs.gh
          ];

          PLAYWRIGHT_BROWSERS_PATH = "${pkgs.playwright-driver.browsers}";
          PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS = "true";

          shellHook = ''
            echo "Ellie portfolio dev shell"
            node --version
            pnpm --version
            gh --version | head -n 1
          '';
        };
      });
    };
}
