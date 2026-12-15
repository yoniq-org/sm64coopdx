#ifndef CAMPUS_ACTORS_H
#define CAMPUS_ACTORS_H

#include "types.h"

// Each actor and its target use the same local coordinate origin during its update.
extern struct Object *gCampusActorTarget;
void campus_actor_contact(f32 dx, f32 dy, f32 dz, f32 radius, f32 height, f32 speed, u32 damage);

#endif
