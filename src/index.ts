class Node24CiGuard {
  name: string;
  version: string;
  vendor: string;

  constructor() {
    this.name = 'node24-ci-guard';
    this.version = '0.1.0';
    this.vendor = 'Guinea Pig Trench LLC';
  }

  check() {
    return {
      name: this.name,
      version: this.version,
      vendor: this.vendor,
      status: 'packaged'
    };
  }
}
