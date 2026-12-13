"""Exercise ROM lookup with small synthetic inputs and a mock port hash table."""
import hashlib
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
import rom


class CartridgeTests(unittest.TestCase):
    data = bytes.fromhex('80371240 11223344 55667788 99aabbcc')

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.port = Path(temp.name)
        self.directory = self.port / 'rom'
        self.directory.mkdir()
        (self.port / 'src/pc').mkdir(parents=True)
        self.enterContext(patch.multiple(rom, PORT=self.port, SIZE=len(self.data)))
        self.hashes()

    def hashes(self, sha1=None, md5=None, enabled=True):
        sha1 = sha1 or hashlib.sha1(self.data, usedforsecurity=False).hexdigest()
        md5 = md5 or hashlib.md5(self.data, usedforsecurity=False).hexdigest()
        (self.port / 'sm64.us.sha1').write_text(sha1 + '  build/us/sm64.us.z64')
        (self.port / 'src/pc/rom_checker.cpp').write_text(
            'static struct VanillaMD5 sVanillaMD5[] = {\n'
            '  // { "us", "' + '0'*32 + '" },\n'
            '  /* { "us", "' + '0'*32 + '" }, */\n'
            '  { "eu", "' + md5 + '" },\n'
            '  ' + ('' if enabled else '// ') + '{ "us", "' + md5 + '" },\n'
            '};\n')

    def test_lookup_ignores_names_and_unrelated_files(self):
        (self.directory / '0.z64').write_bytes(self.data[:-1])
        (self.directory / '1.z64').write_bytes(bytes(len(self.data)))
        (self.directory / 'My dump (USA) #1 $!').write_bytes(self.data)
        self.assertEqual(rom.cartridge(), self.data)

    def test_all_byte_orders_without_writing(self):
        for size in (1, 2, 4):
            with self.subTest(size=size):
                source = b''.join(self.data[i:i+size][::-1] for i in range(0, len(self.data), size))
                path = self.directory / 'game.rom'
                path.write_bytes(source)
                self.assertEqual(rom.cartridge(), self.data)
                self.assertEqual(path.read_bytes(), source)
                self.assertEqual(list(self.directory.iterdir()), [path])

    def test_requires_both_port_hashes_and_active_region(self):
        (self.directory / 'game.z64').write_bytes(self.data)
        for settings in ({'sha1': '0'*40}, {'md5': '0'*32}, {'enabled': False}):
            self.hashes(**settings)
            with self.subTest(settings=settings), self.assertRaises(SystemExit):
                rom.cartridge()

    def test_no_fallback_or_symlink(self):
        outside = self.port / 'game.z64'
        outside.write_bytes(self.data)
        with patch.dict('os.environ', ROM=str(outside)):
            with self.assertRaisesRegex(SystemExit, 'rom/'):
                rom.cartridge()
        link = self.directory / 'game.z64'
        link.symlink_to(outside)
        with self.assertRaisesRegex(SystemExit, 'rom/'):
            rom.cartridge()
        link.unlink()
        self.directory.rmdir()
        with self.assertRaisesRegex(SystemExit, 'rom/'):
            rom.cartridge()
        self.directory.symlink_to(self.port, target_is_directory=True)
        with self.assertRaisesRegex(SystemExit, 'rom/'):
            rom.cartridge()


if __name__ == '__main__':
    unittest.main()
