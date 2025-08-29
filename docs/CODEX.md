# CODEX — Coding Conventions

- Conventional Commits（feat/fix/chore）
- ドメイン毎のモジュール分割（users/auth/health/...）
- DTO は class-validator で厳格に（whitelist + transform）
- 例外は HttpException に正規化
- セキュリティ：argon2 でパスワード/RTをハッシュ化
- Auth：Bearer JWT（access）+ refresh（ローテーション）
- Config：@nestjs/config + Joi で必須ENV検証
- Cache：@nestjs/cache-manager + Redis
- 観測性：構造化ログ/リクエストID/ヘルスチェック
