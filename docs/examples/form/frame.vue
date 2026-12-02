<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Align">
                <n-select v-model="binds.align" :options="aligns" />
            </n-form-item>
        </div>
        <div class="demo-box">
            <n-form v-bind="binds" :form="form">
                <n-form-frame style="height: 400px;">
                    <n-form-group label="Account" icon="fa fa-user">
                        <n-form-item label="Name">
                            <n-input v-model="form.name" />
                        </n-form-item>
                        <n-form-item label="Email">
                            <n-input v-model="form.email" />
                        </n-form-item>
                    </n-form-group>
                    <n-form-group label="Address" icon="fa fa-location-dot">
                        <n-form-item label="Street">
                            <n-input v-model="form.street" />
                        </n-form-item>
                        <n-form-item label="Zip">
                            <n-input v-model="form.zip" />
                        </n-form-item>
                        <n-form-item label="City">
                            <n-input v-model="form.city" />
                        </n-form-item>
                    </n-form-group>
                    <n-form-group label="Preferences" icon="fa fa-sliders">
                        <n-form-item label="Newsletter">
                            <n-switch v-model="form.newsletter">Subscribe to newsletter</n-switch>
                        </n-form-item>
                        <n-form-item label="Language">
                            <n-select v-model="form.language" :options="languages" />
                        </n-form-item>
                    </n-form-group>
                    <n-form-group label="Notes" icon="fa fa-note-sticky">
                        <n-form-item label="Notes">
                            <n-textarea v-model="form.notes" />
                        </n-form-item>
                    </n-form-group>
                </n-form-frame>
            </n-form>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Aligns, Languages } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', align: 'vertical',
            },
            form: {
                name: '', email: '', street: '', zip: '', city: '', newsletter: true, language: 'en', notes: '',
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

        languages()
        {
            return Languages;
        },

    },

};
</script>