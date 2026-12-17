/** Заголовок Authorization для HTTP Basic: base64 від «логін:пароль». */
export function basicAuth(login: string, password: string): string {
  return 'Basic ' + Buffer.from(`${login}:${password}`).toString('base64');
}
