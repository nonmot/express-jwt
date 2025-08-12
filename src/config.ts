type Config = {
  jwt: {
    secret: string;
    options: {
      algorithm: string;
      expiresIn: string
    }
  }
};

const config: Config = {
  jwt: {
    secret: 'secret_key_goes_here',
    options: {
      algorithm: 'HS256',
      expiresIn: '10m'
    }
  }
}

export default config;
