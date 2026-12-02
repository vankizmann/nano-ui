<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Align">
                <n-select v-model="binds.align" :options="aligns" />
            </n-form-item>
            <n-form-item label="Kind">
                <n-select v-model="binds.kind" :options="kinds" />
            </n-form-item>
            <n-form-item label="Collapsible">
                <n-switch v-model="group.collapse">Enable collapse</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <n-form v-bind="binds" :form="form">
                <n-form-group v-model="visible" v-bind="group" label="Personal information" icon="fa fa-user">
                    <template #action>
                        <n-button>$slots.action</n-button>
                    </template>
                    <n-form-item label="First name">
                        <n-input v-model="form.firstName" />
                    </n-form-item>
                    <n-form-item label="Last name">
                        <n-input v-model="form.lastName" />
                    </n-form-item>
                    <n-form-item label="Email">
                        <n-input v-model="form.email" />
                    </n-form-item>
                    <n-form-item label="Phone">
                        <n-input v-model="form.phone" />
                    </n-form-item>
                </n-form-group>
            </n-form>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form) }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Aligns, Kinds } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', align: 'vertical', kind: 'classic',
            },
            group: {
                collapse: true,
            },
            visible: true,
            form: {
                firstName: '', lastName: '', email: '', phone: '',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        aligns()
        {
            return Aligns;
        },

        kinds()
        {
            return Kinds;
        },

    },

};
</script>