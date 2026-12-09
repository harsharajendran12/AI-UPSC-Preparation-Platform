/**
 * Optional subjects that have classes. A subject is added here only when every unit of
 * both its papers has at least one lesson (syllabus.ts enforces this).
 */
import type { OptionalModule } from './define';
import { agriculture } from './agriculture';
import { animalHusbandry } from './animal-husbandry';
import { anthropology } from './anthropology';
import { botany } from './botany';
import { chemistry } from './chemistry';
import { civilEngineering } from './civil-engineering';
import { commerce } from './commerce';
import { economics } from './economics';
import { electricalEngineering } from './electrical-engineering';
import { geography } from './geography';
import { geology } from './geology';
import { history } from './history';
import { law } from './law';
import { management } from './management';
import { mathematics } from './mathematics';
import { mechanicalEngineering } from './mechanical-engineering';
import { medicalScience } from './medical-science';
import { philosophy } from './philosophy';
import { physics } from './physics';
import { psir } from './psir';
import { psychology } from './psychology';
import { publicAdministration } from './public-administration';
import { sociology } from './sociology';
import { statistics } from './statistics';
import { zoology } from './zoology';
import { literatureModules } from './literature';

export const optionalModules: OptionalModule[] = [agriculture, animalHusbandry, anthropology, botany, chemistry, civilEngineering, commerce, economics, electricalEngineering, geography, geology, history, law, management, mathematics, mechanicalEngineering, medicalScience, philosophy, physics, psir, psychology, publicAdministration, sociology, statistics, zoology, ...literatureModules];
