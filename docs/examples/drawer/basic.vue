<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Position">
                <n-select v-model="binds.position" :options="positions" />
            </n-form-item>
            <n-form-item label="Closable">
                <n-switch v-model="binds.closable">Close on backdrop or ESC</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row" :key="'drawer-' + binds.closable">
                <n-button type="primary">Open drawer</n-button>
                <n-drawer ref="drawer" v-model="form.visible" v-bind="binds" width="30%">
                    <template #header>
                        <h3>Drawer title</h3>
                    </template>
                    <template #default>
                        <div style="padding: 16px 20px">
                            <h3>Information</h3>
                            <p style="margin-bottom: 20px;">This is the drawer content. You can put any components or HTML here. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam euismod eros vitae dolor rhoncus, vel tincidunt nunc vulputate.</p>
                            <n-button type="default" @click="$refs.drawer.close()">Close drawer in content</n-button>
                        </div>
                    </template>
                    <template #footer>
                        <div class="demo-row" style="justify-content: flex-end">
                            <n-button type="primary" @click="$refs.drawer.close()">Done</n-button>
                        </div>
                    </template>
                </n-drawer>
            </div>
            <h3>Value</h3>
            <code>{{ form.visible }}</code>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, DrawerPositions } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', position: 'right', closable: true,
            },
            form: {
                visible: false,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        positions()
        {
            return DrawerPositions;
        },

    },

};
</script>