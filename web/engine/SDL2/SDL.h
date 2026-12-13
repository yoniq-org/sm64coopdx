#ifndef CAMPUS_WEB_SDL_H
#define CAMPUS_WEB_SDL_H

/*
 * data/dynos.h includes SDL unconditionally. None of the C translation
 * units in the web target uses SDL types or calls. Browser input, audio
 * and video live in src/. Keep this include local to the web build so
 * a clean Emscripten SDK doesn't have to install its optional SDL port.
 */

#endif
