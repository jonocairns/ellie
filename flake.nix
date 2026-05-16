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
      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell {
          packages = [
            pkgs.nodejs_22
            pkgs.pnpm
            pkgs.gh
          ];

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
