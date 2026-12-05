import {describe, expect, it} from 'vitest'
import {createPinia, setActivePinia} from 'pinia'
import {useWizardStore} from '@/store/modules/WizardStore'

describe('moon configuration', () => {
    it('provides a default Moon mission configuration', () => {
        expect.assertions(4)

        setActivePinia(createPinia())
        const wizard = useWizardStore()

        wizard.resetConfigDefault('moon')

        expect(wizard.configuration.location).toBe('moon')
        expect(wizard.configuration.powerGeneration.type).toBe('solar_pv_array_moon')
        expect(wizard.configuration.crewQuarters.type).not.toBe('none')
        expect(wizard.getPresets('moon')).toHaveProperty('one_human')
    })

    it('formats the Moon configuration for the simulation backend', () => {
        expect.assertions(1)

        setActivePinia(createPinia())
        const wizard = useWizardStore()
        wizard.resetConfigDefault('moon')

        expect(wizard.getFormattedConfiguration).toMatchObject({
            location: 'moon',
            solar_pv_array_moon: {amount: 30},
            duration: {type: 'day', value: 30},
        })
    })
})
